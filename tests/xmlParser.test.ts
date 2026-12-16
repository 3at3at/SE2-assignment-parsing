import * as fileReader from "../src/utils/readDataFile";
import { parseXML } from "../src/parsers/xmlParser";

type Catalog = {
    catalog: {
        item: Array<{ "#text": string; "@_id": string }>;
        metadata: { title: string };
    };
};

describe("parseXML", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    test("parses nested XML, repeated elements, and attributes as strings", () => {
        // Arrange
        const content = "<catalog><item id=\"1\">First</item><item id=\"2\">Second</item><metadata><title>2026</title></metadata></catalog>";
        jest.spyOn(fileReader, "readDataFile").mockReturnValue(content);

        // Act
        const result = parseXML("catalog.xml") as Catalog;

        // Assert
        expect(result.catalog.item).toEqual([
            { "#text": "First", "@_id": "1" },
            { "#text": "Second", "@_id": "2" }
        ]);
        expect(result.catalog.metadata.title).toBe("2026");
        expect(typeof result.catalog.metadata.title).toBe("string");
    });

    test("preserves elements with missing optional fields", () => {
        // Arrange
        jest.spyOn(fileReader, "readDataFile").mockReturnValue("<order><id>1</id></order>");

        // Act
        const result = parseXML("partial.xml");

        // Assert
        expect(result).toEqual({ order: { id: "1" } });
    });

    test("rejects malformed XML", () => {
        // Arrange
        jest.spyOn(fileReader, "readDataFile").mockReturnValue("<order><id>1</order>");

        // Act and Assert
        expect(() => parseXML("broken.xml")).toThrow("Invalid XML format");
    });

    test("propagates file-reading errors", () => {
        // Arrange
        const error = new Error("Unable to read file");
        jest.spyOn(fileReader, "readDataFile").mockImplementation(() => {
            throw error;
        });

        // Act and Assert
        expect(() => parseXML("missing.xml")).toThrow(error);
    });

    test("parses the provided toy orders dataset", () => {
        // Arrange
        const filePath = "src/data/toy orders.xml";

        // Act
        const result = parseXML(filePath);

        // Assert
        expect(result).toEqual(expect.objectContaining({ data: expect.anything() }));
    });
});
