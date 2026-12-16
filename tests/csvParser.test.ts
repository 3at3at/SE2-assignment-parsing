import * as fileReader from "../src/utils/readDataFile";
import { parseCSV } from "../src/parsers/csvParser";

describe("parseCSV", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    test("parses headers, multiple rows, quoted commas, and empty lines", () => {
        // Arrange
        const content = "id,name,price\n1,\"Cake, chocolate\",12\n\n2,Toy,8\n";
        jest.spyOn(fileReader, "readDataFile").mockReturnValue(content);

        // Act
        const result = parseCSV("orders.csv");

        // Assert
        expect(result).toEqual([
            { id: "1", name: "Cake, chocolate", price: "12" },
            { id: "2", name: "Toy", price: "8" }
        ]);
        expect(typeof result[0].price).toBe("string");
    });

    test("rejects rows with missing columns", () => {
        // Arrange
        jest.spyOn(fileReader, "readDataFile").mockReturnValue("id,name,price\n1,Cake\n");

        // Act and Assert
        expect(() => parseCSV("partial.csv")).toThrow("Invalid Record Length");
    });

    test("rejects malformed CSV", () => {
        // Arrange
        jest.spyOn(fileReader, "readDataFile").mockReturnValue("id,name\n1,\"Unclosed value");

        // Act and Assert
        expect(() => parseCSV("broken.csv")).toThrow();
    });

    test("propagates file-reading errors", () => {
        // Arrange
        const error = new Error("Unable to read file");
        jest.spyOn(fileReader, "readDataFile").mockImplementation(() => {
            throw error;
        });

        // Act and Assert
        expect(() => parseCSV("missing.csv")).toThrow(error);
    });

    test("parses the provided cake orders dataset", () => {
        // Arrange
        const filePath = "src/data/cake orders.csv";

        // Act
        const result = parseCSV(filePath);

        // Assert
        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toEqual(expect.objectContaining({ id: "0", Type: "Sponge" }));
    });
});
