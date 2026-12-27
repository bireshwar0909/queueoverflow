import { Permission } from "node-appwrite";
import { answerCollection, db } from "@/models/name";
import { databases } from "./config";

export default async function createAnswerCollection() {
    // Creating Collection
    await databases.createCollection({
        databaseId: db,
        collectionId: answerCollection,
        name: answerCollection,
        permissions: [
            Permission.create("users"),
            Permission.read("any"),
            Permission.read("users"),
            Permission.update("users"),
            Permission.delete("users"),
        ],
    });
    console.log("Answer Collection Created");

    // Creating Attributes
    await Promise.all([
        databases.createStringAttribute({
            databaseId: db,
            collectionId: answerCollection,
            key: "content",
            size: 10000,
            required: true,
        }),
        databases.createStringAttribute({
            databaseId: db,
            collectionId: answerCollection,
            key: "questionId",
            size: 50,
            required: true,
        }),
        databases.createStringAttribute({
            databaseId: db,
            collectionId: answerCollection,
            key: "authorId",
            size: 50,
            required: true,
        }),
    ]);
    console.log("Answer Attributes Created");
}