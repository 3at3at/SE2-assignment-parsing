import { readDataFile } from "../utils/readDataFile";

export function parseJSON(filePath: string): unknown {
    const content = readDataFile(filePath);

    return JSON.parse(content);
}