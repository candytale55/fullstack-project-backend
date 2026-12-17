/* Handles progress routes and persists study days for the learner's time zone. */

import type { Request, Response } from "express";
import mongoose from "mongoose";
import Course from "../models/Course.model";
import Progress from "../models/Progress.model";

/* ------------------------------------- */
/*           Progress Controllers        */
/* ------------------------------------- */

const getAllProgress = async (
    _req: Request,
    res: Response
) => {
    try {
        const progress = await Progress
            .find()
            .populate(
                "user",
                "name email"
            )
            .populate(
                "course",
                "title level"
            )
            .populate(
                "completedExercises",
                "title type"
            );

        return res.status(200).json(progress);

    } catch {
        return res.status(400).json({
            error: "Failed to get progress"
        });
    }
};


/* ========================================== */
/* Save completed study session              */
/* ========================================== */

type StudySessionBody = {
    questionsAnswered: number;
    correctAnswers: number;
    unitId?: string;
    timeZone: string;
};

// Converts an instant into the learner's local calendar date. Storing a date-only
// value prevents a late-night session from being counted on the server's time zone.
const formatStudyDay = (date: Date, timeZone: string): string => {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(date);
    const values = new Map(
        parts.map((part) => [part.type, part.value])
    );

    return `${values.get("year")}-${values.get("month")}-${values.get("day")}`;
};


const saveStudySession = async (
    req: Request<
        { courseId: string },
        {},
        StudySessionBody
    >,
    res: Response
) => {
    try {

        // isAuth adds the authenticated user to req.user.
        if (!req.user) {
            return res.status(401).json({
                error: "Unauthorized"
            });
        }

        const {
            questionsAnswered,
            correctAnswers,
            unitId,
            timeZone,
        } = req.body;


        // Validate the results received from the exercise.
        if (
            !Number.isInteger(questionsAnswered) ||
            !Number.isInteger(correctAnswers) ||
            questionsAnswered < 1 ||
            correctAnswers < 0 ||
            correctAnswers > questionsAnswered
        ) {
            return res.status(400).json({
                error: "Invalid session data"
            });
        }

        if (
            !mongoose.Types.ObjectId.isValid(
                req.params.courseId
            )
        ) {
            return res.status(400).json({
                error: "Invalid course id"
            });
        }

        // `unitId` is optional, but if sent it must be a non-empty embedded Unit id.
        // Checking the runtime type avoids accepting malformed JSON values.
        if (
            unitId !== undefined &&
            (typeof unitId !== "string" ||
                !unitId ||
                !mongoose.Types.ObjectId.isValid(unitId))
        ) {
            return res.status(400).json({
                error: "Invalid unit id"
            });
        }

        if (typeof timeZone !== "string") {
            return res.status(400).json({
                error: "Invalid time zone"
            });
        }

        const now = new Date();
        let studyDay: string;

        try {
            studyDay = formatStudyDay(now, timeZone);
        } catch (error) {
            if (error instanceof RangeError) {
                return res.status(400).json({
                    error: "Invalid time zone"
                });
            }

            throw error;
        }

        const course = await Course.findById(req.params.courseId)
            .select("units._id")
            .lean();

        if (!course) {
            return res.status(404).json({ error: "Course not found" });
        }

        if (unitId && !course.units?.some((unit) => unit._id?.equals(unitId))) {
            return res.status(400).json({ error: "Unit does not belong to the course" });
        }

        // Increment the session counters atomically and record each study day once.
        const progress = await Progress.findOneAndUpdate(
            {
                user: req.user._id,
                course: req.params.courseId
            },
            {
                $inc: {
                    completedSessions: 1,
                    questionsAnswered,
                    correctAnswers
                },
                $set: {
                    lastStudiedAt: now,
                    ...(unitId && {
                        lastStudiedUnitId: unitId
                    })
                },
                $addToSet: {
                    studyDays: studyDay
                }
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        /*
         * Populate the course information
         * before returning the response.
         */
        await progress.populate(
            "course",
            "title level"
        );

        return res.status(200).json(
            progress
        );

    } catch (error) {

        return res.status(400).json({
            error: "Failed to save study session"
        });
    }
};


/* ========================================== */
/* Get authenticated user's progress          */
/* ========================================== */

const getMyProgress = async (
    req: Request,
    res: Response
) => {

    try {
        // Check if the user is authenticated.
        // => isAuth middleware adds the user to the request object as req.user.
        if (!req.user) {
            return res.status(401).json({
                error: "Unauthorized"
            });
        }

        const progress =
            await Progress
                .find({
                    user: req.user._id
                })
                .sort({
                    lastStudiedAt: -1
                })
                .populate(
                    {
                        path: "course",
                        select: "title level structure language",
                        populate: {
                            path: "language",
                            select: "name nativeName code"
                        }
                    }
                );

        return res.status(200).json(
            progress
        );

    } catch (error) {

        return res.status(400).json({
            error: "Failed to get user progress"
        });
    }
};


/* ========================================== */

const getProgress = async (
    req: Request<{ id: string }>,
    res: Response
) => {
    try {
        const progress = await Progress
            .findById(req.params.id)
            .populate(
                "course",
                "title level"
            )
            .populate(
                "completedExercises",
                "title type"
            );

        if (!progress) {
            return res.status(404).json({
                error: "Progress not found"
            });
        }

        return res.status(200).json(progress);

    } catch {
        return res.status(400).json({
            error: "Failed to get progress"
        });
    }
};


/* ========================================== */

const getUserCourseProgress = async (
    req: Request<{
        userId: string;
        courseId: string;
    }>,
    res: Response
) => {
    try {
        const progress = await Progress
            .findOne({
                user: req.params.userId,
                course: req.params.courseId
            })
            .populate(
                "course",
                "title level"
            )
            .populate(
                "completedExercises",
                "title type"
            );

        if (!progress) {
            return res.status(404).json({
                error: "Progress not found"
            });
        }

        return res.status(200).json(progress);

    } catch {
        return res.status(400).json({
            error: "Failed to get progress"
        });
    }
};


/* ========================================== */

type CreateProgressBody = {
    user: string;
    course: string;
};

const createProgress = async (
    req: Request<{}, {}, CreateProgressBody>,
    res: Response
) => {
    try {
        const progress = await Progress.create({
            user: req.body.user,
            course: req.body.course,
            completedExercises: []
        });

        return res.status(201).json(progress);

    } catch {
        return res.status(400).json({
            error: "Failed to create progress"
        });
    }
};


/* ========================================== */

const completeExercise = async (
    req: Request<{
        userId: string;
        courseId: string;
        exerciseId: string;
    }>,
    res: Response
) => {
    try {
        const progress = await Progress.findOneAndUpdate(
            {
                user: req.params.userId,
                course: req.params.courseId
            },
            {
                $addToSet: {
                    completedExercises:
                        req.params.exerciseId
                }
            },
            {
                new: true,
                upsert: true,
                runValidators: true
            }
        );

        return res.status(200).json(progress);

    } catch {
        return res.status(400).json({
            error: "Failed to complete exercise"
        });
    }
};

/* ========================================== */

const resetProgress = async (
    req: Request<{ id: string }>,
    res: Response
) => {
    try {
        const progress = await Progress.findByIdAndUpdate(
            req.params.id,
            {
                completedExercises: []
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!progress) {
            return res.status(404).json({
                error: "Progress not found"
            });
        }

        return res.status(200).json(progress);

    } catch {
        return res.status(400).json({
            error: "Failed to reset progress"
        });
    }
};

/* ========================================== */

const deleteProgress = async (
    req: Request<{ id: string }>,
    res: Response
) => {
    try {
        const progress =
            await Progress.findByIdAndDelete(
                req.params.id
            );

        if (!progress) {
            return res.status(404).json({
                error: "Progress not found"
            });
        }

        return res.status(200).json({
            message: "Progress deleted successfully"
        });

    } catch {
        return res.status(400).json({
            error: "Failed to delete progress"
        });
    }
};

/* ========================================== */

export {
    getAllProgress,
    getProgress,
    getUserCourseProgress,
    createProgress,
    completeExercise,
    resetProgress,
    deleteProgress,
    getMyProgress,
    saveStudySession
};