import { readdirSync, readFileSync } from "fs"
import { join, resolve } from "path"
import ts from "typescript"
import pkg from "../package.json"

const packagesPath = resolve(__dirname, "../..")

// Returns the relative import specifiers (as "package/file: specifier") that an ESM consumer cannot resolve
// with "moduleResolution": "nodenext". TypeScript copies the specifiers of the source files to the
// published declaration files unchanged, so checking the source files is enough.
function getUnresolvedImports(packageName: string): string[] {
    const sourcePath = join(packagesPath, packageName, "src")
    const options: ts.CompilerOptions = {
        module: ts.ModuleKind.NodeNext,
        moduleResolution: ts.ModuleResolutionKind.NodeNext,
        resolveJsonModule: true
    }

    return readdirSync(sourcePath, { recursive: true, encoding: "utf8" })
        .filter((file) => file.endsWith(".ts"))
        .flatMap((file) => {
            const filePath = join(sourcePath, file)

            return ts
                .preProcessFile(readFileSync(filePath, "utf8"))
                .importedFiles.map(({ fileName }) => fileName)
                .filter((specifier) => specifier.startsWith("."))
                .filter(
                    (specifier) =>
                        !ts.resolveModuleName(
                            specifier,
                            filePath,
                            options,
                            ts.sys,
                            undefined,
                            undefined,
                            ts.ModuleKind.ESNext
                        ).resolvedModule
                )
                .map((specifier) => `${packageName}/${file}: ${specifier}`)
        })
}

describe("Types", () => {
    it("Should only use relative imports that resolve under nodenext", () => {
        const packageNames = ["core", "data", "group", "identity", "proof", "utils"]

        expect(packageNames.flatMap(getUnresolvedImports)).toEqual([])
    })

    it("Should point each subpath export to its own types", () => {
        expect(pkg.exports["./identity"].types).toBe("./src/identity/types/index.d.ts")
        expect(pkg.exports["./group"].types).toBe("./src/group/types/index.d.ts")
        expect(pkg.exports["./proof"].types).toBe("./src/proof/types/index.d.ts")
    })
})
