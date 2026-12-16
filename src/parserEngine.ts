import { extname } from "path";

import { parseJSON } from "./parsers/jsonParser";
import { parseXML } from "./parsers/xmlParser";
import { parseCSV } from "./parsers/csvParser";

export function parseFile(filePath: string): unknown {

    const extension = extname(filePath).toLowerCase();

    switch (extension) {

        case ".json":
            return parseJSON(filePath);

        case ".xml":
            return parseXML(filePath);

        case ".csv":
            return parseCSV(filePath);

        default:
            throw new Error(`Unsupported file format: ${extension}`);
    }
}