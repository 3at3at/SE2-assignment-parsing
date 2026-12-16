import { XMLParser, XMLValidator } from "fast-xml-parser";
import { readDataFile } from "../utils/readDataFile";

export function parseXML(filePath: string): unknown {

    const content = readDataFile(filePath);

    if (XMLValidator.validate(content) !== true) {
        throw new Error("Invalid XML format");
    }

    const parser = new XMLParser({
        ignoreAttributes: false,
        ignoreDeclaration: true,
        parseTagValue: false
    });

    return parser.parse(content);
}