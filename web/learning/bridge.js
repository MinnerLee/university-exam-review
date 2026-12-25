globalThis.createReviewEngine = bytes => {
  const module = bytes instanceof WebAssembly.Module ? bytes : new WebAssembly.Module(bytes);
  const engine = new WebAssembly.Instance(module).exports;
  const utf8 = new TextEncoder(), decoder = new TextDecoder();
  return (op, value) => {
    const raw = utf8.encode(JSON.stringify(value));
    const offset = engine.reserve(raw.length);
    new Uint8Array(engine.memory.buffer, offset, raw.length).set(raw);
    const length = engine.dispatch(op);
    const result = JSON.parse(decoder.decode(new Uint8Array(engine.memory.buffer, engine.output(), length)));
    if (result.error) throw new Error(result.error);
    return result;
  };
};
