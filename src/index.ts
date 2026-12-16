import { parseFile } from "./parserEngine";

const files = [
    "src/data/book orders.json",
    "src/data/cake orders.csv",
    "src/data/toy orders.xml",
    "src/data/empty.json",
    "src/data/document.pdf"
];

for (const file of files) {

    try {
        const result = parseFile(file);

        console.log("Success:", file);
        console.dir(result, { depth: 2 });

    } catch (error) {
        if (error instanceof Error) {
            console.error("Failed:", file);
            console.error(error.message);
        } else {
            console.error("Failed:", file, error);
        }
    }
}