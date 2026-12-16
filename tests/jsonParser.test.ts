import * as fileReader from "../src/utils/readDataFile";
import { parseJSON } from "../src/parsers/jsonParser";

describe("parseJSON", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    test("parses valid JSON objects with all supported value types", () => {
        // Arrange
        const content = '{"name":"Ada","count":3,"active":true,"note":null,"details":{"city":"Beirut"}}';
        jest.spyOn(fileReader, "readDataFile").mockReturnValue(content);

        // Act
        const result = parseJSON("order.json");

        // Assert
        expect(result).toEqual({
            name: "Ada",
            count: 3,
            active: true,
            note: null,
            details: { city: "Beirut" }
        });
    });

    test("parses valid JSON arrays", () => {
        // Arrange
        jest.spyOn(fileReader, "readDataFile").mockReturnValue('["book", 2, false]');

        // Act
        const result = parseJSON("orders.json");

        // Assert
        expect(result).toEqual(["book", 2, false]);
    });

    test("preserves objects with missing optional fields", () => {
        // Arrange
        jest.spyOn(fileReader, "readDataFile").mockReturnValue('{"name":"Ada"}');

        // Act
        const result = parseJSON("partial.json");

        // Assert
        expect(result).toEqual({ name: "Ada" });
    });

    test("rejects malformed JSON", () => {
        // Arrange
        jest.spyOn(fileReader, "readDataFile").mockReturnValue('{"name": }');

        // Act and Assert
        expect(() => parseJSON("broken.json")).toThrow(SyntaxError);
    });

    test("propagates file-reading errors", () => {
        // Arrange
        const error = new Error("Unable to read file");
        jest.spyOn(fileReader, "readDataFile").mockImplementation(() => {
            throw error;
        });

        // Act and Assert
        expect(() => parseJSON("missing.json")).toThrow(error);
    });

    test("parses the provided book orders dataset", () => {
        // Arrange
        const filePath = "src/data/book orders.json";

        // Act
        const result = parseJSON(filePath);

        // Assert
        expect(Array.isArray(result)).toBe(true);
        expect(result).toEqual(expect.arrayContaining([expect.objectContaining({ "Order ID": "2001" })]));
    });
});
