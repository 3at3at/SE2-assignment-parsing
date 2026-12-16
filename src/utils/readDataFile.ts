import { readFileSync } from "fs";

export function readDataFile(filePath: string): string {

    const content = readFileSync(filePath, "utf-8");

    if (content.trim() === "") {
        throw new Error("File is empty");
    }

    return content;
}