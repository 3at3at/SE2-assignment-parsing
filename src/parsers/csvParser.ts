import { parse } from "csv-parse/sync";
import { readDataFile } from "../utils/readDataFile";

export function parseCSV(filePath: string): Record<string, string>[] {

    const content = readDataFile(filePath);

    return parse(content, {
        columns: true,
        skip_empty_lines: true,
        trim: true
    });
}