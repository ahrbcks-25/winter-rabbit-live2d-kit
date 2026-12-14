import { readFile } from 'node:fs/promises'
import { parseRigManifest } from '../src/characters/parseRig.ts'

const [manifestPath, ...extra] = process.argv.slice(2)
if (!manifestPath || extra.length) {
  console.error('Usage: npm run check -- path/to/rig.json')
  process.exitCode = 2
} else {
  try {
    const input = JSON.parse(await readFile(manifestPath, 'utf8'))
    if (input?.schema !== undefined && input.schema !== 1 && input.schema !== 2) {
      throw new Error('Expected rig schema 1 or 2')
    }

    const rig = parseRigManifest(input, 'local', { maxParts: 256, maxCanvasDim: 8192 })
    const knownParts = new Set(rig.parts.map(({ id }) => id))
    if (knownParts.size !== rig.parts.length) {
      throw new Error('Part IDs must be unique')
    }
    for (const { id, clipBy } of rig.parts) {
      if (clipBy && (clipBy === id || !knownParts.has(clipBy))) {
        throw new Error(`Invalid clip mask "${clipBy}" on "${id}"`)
      }
    }

    console.log(JSON.stringify({
      model: rig.modelName,
      width: rig.canvasWidth,
      height: rig.canvasHeight,
      parts: rig.parts.length,
      capabilities: rig.capabilities,
    }, null, 2))
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
