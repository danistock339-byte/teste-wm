// The static export stores complete Framer CMS files. Read their byte ranges locally.
export async function readCmsRanges(url, ranges, request) {
  const response = await request(new URL(url));
  if (response.status !== 200) {
    throw new Error(`CMS request failed: ${response.status} ${response.statusText}`);
  }
  const bytes = new Uint8Array(await response.arrayBuffer());
  return ranges.map(({ from, to }) => {
    if (!Number.isSafeInteger(from) || !Number.isSafeInteger(to) ||
        from < 0 || to < from || to > bytes.length) {
      throw new RangeError(`Invalid CMS range ${from}–${to} for ${bytes.length} bytes`);
    }
    return bytes.slice(from, to);
  });
}
