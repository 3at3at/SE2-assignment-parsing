import * as csvParser from "../src/parsers/csvParser";
import * as jsonParser from "../src/parsers/jsonParser";
import * as xmlParser from "../src/parsers/xmlParser";
import { logger } from "../src/logger";
import { parseFile } from "../src/parserEngine";

describe("parseFile", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    test("uses the JSON parser for JSON files", () => {
        // Arrange
        const expected = { format: "json" };
        const parser = jest.spyOn(jsonParser, "parseJSON").mockReturnValue(expected);

        // Act
        const result = parseFile("orders.json");

        // Assert
        expect(parser).toHaveBeenCalledWith("orders.json");
        expect(result).toBe(expected);
    });

    test("uses the XML parser for XML files", () => {
        // Arrange
        const expected = { format: "xml" };
        const parser = jest.spyOn(xmlParser, "parseXML").mockReturnValue(expected);

        // Act
        const result = parseFile("orders.xml");

        // Assert
        expect(parser).toHaveBeenCalledWith("orders.xml");
        expect(result).toBe(expected);
    });

    test("uses the CSV parser for CSV files", () => {
        // Arrange
        const expected = [{ format: "csv" }];
        const parser = jest.spyOn(csvParser, "parseCSV").mockReturnValue(expected);

        // Act
        const result = parseFile("orders.csv");

        // Assert
        expect(parser).toHaveBeenCalledWith("orders.csv");
        expect(result).toBe(expected);
    });

    test("matches uppercase file extensions", () => {
        // Arrange
        const expected = { format: "json" };
        const parser = jest.spyOn(jsonParser, "parseJSON").mockReturnValue(expected);

        // Act
        const result = parseFile("ORDERS.JSON");

        // Assert
        expect(parser).toHaveBeenCalledWith("ORDERS.JSON");
        expect(result).toBe(expected);
    });

    test("rejects unsupported file extensions", () => {
        // Arrange
        const filePath = "orders.yaml";

        // Act and Assert
        expect(() => parseFile(filePath)).toThrow("Unsupported file format: .yaml");
    });

    test("propagates parser errors", () => {
        // Arrange
        const error = new Error("Invalid JSON");
        jest.spyOn(jsonParser, "parseJSON").mockImplementation(() => {
            throw error;
        });

        // Act and Assert
        expect(() => parseFile("broken.json")).toThrow(error);
    });

    test("runs the command-line entry point for successes and both error forms", () => {
        // Arrange
        const log = jest.spyOn(console, "log").mockImplementation(() => undefined);
        const directory = jest.spyOn(console, "dir").mockImplementation(() => undefined);
        const error = jest.spyOn(console, "error").mockImplementation(() => undefined);
        const parser = jest.fn((filePath: string): unknown => {
            if (filePath.endsWith("empty.json")) {
                throw new Error("File is empty");
            }

            if (filePath.endsWith("document.pdf")) {
                throw "Unexpected parser failure";
            }

            return { parsed: true };
        });

        // Act
        jest.isolateModules(() => {
            jest.doMock("../src/parserEngine", () => ({ parseFile: parser }));
            jest.requireActual("../src/index");
        });

        // Assert
        expect(parser).toHaveBeenCalledTimes(5);
        expect(log).toHaveBeenCalledTimes(3);
        expect(directory).toHaveBeenCalledTimes(3);
        expect(error).toHaveBeenCalledTimes(3);
    });

    test("configures a usable application logger", () => {
        // Arrange
        const message = "Parser test log";

        // Act
        logger.info(message);

        // Assert
        expect(logger.level).toBe("info");
    });
});
