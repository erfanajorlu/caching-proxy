// ...existing code...
export interface ParsedArgs {
  port: number;
  origin: string;
}

export function parseArgs(argv: string[] = process.argv.slice(2)): ParsedArgs {
  const parsed: ParsedArgs = {
    port: Number(process.env.PORT ?? 8080),
    origin: process.env.ORIGIN ?? '',
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if ((a === '--port') && argv[i + 1]) {
      const p = parseInt(argv[i + 1], 10);
      if (!Number.isNaN(p)) parsed.port = p;
      i++;
    } else if ((a === '--origin') && argv[i + 1]) {
      parsed.origin = argv[i + 1];
      i++;
    }
  }

  return parsed;
}