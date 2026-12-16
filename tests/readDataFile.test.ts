import { join } from "path";

import { readDataFile } from "../src/utils/readDataFile";

const fixturesDirectory = join(__dirname, "fixtures");

describe("readDataFile", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    test("reads a valid file and returns its string content", () => {
        // Arrange
        const filePath = join(fixturesDirectory, "valid.txt");

        // Act
        const content = readDataFile(filePath);

        // Assert
        expect(typeof content).toBe("string");
        expect(content).toBe("Controlled test content.\n");
    });

    test("rejects an empty file", () => {
        // Arrange
        const filePath = join(fixturesDirectory, "empty.txt");

        // Act and Assert
        expect(() => readDataFile(filePath)).toThrow("File is empty");
    });

    test("rejects a file containing only whitespace", () => {
        // Arrange
        const filePath = join(fixturesDirectory, "whitespace.txt");

        // Act and Assert
        expect(() => readDataFile(filePath)).toThrow("File is empty");
    });

    test("propagates file-system errors for nonexistent files", () => {
        // Arrange
        const filePath = join(fixturesDirectory, "does-not-exist.txt");

        // Act and Assert
        expect(() => readDataFile(filePath)).toThrow();
    });
});
