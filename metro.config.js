// Configuração do Metro (bundler do Expo).
// O expo-sqlite na web roda um SQLite em WebAssembly: o Metro precisa aceitar arquivos .wasm,
// e o servidor precisa mandar os cabeçalhos COEP/COOP para o navegador liberar o SharedArrayBuffer.
// Ver "Web setup" em https://docs.expo.dev/versions/latest/sdk/sqlite/
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

config.resolver.assetExts.push("wasm");

config.server.enhanceMiddleware = (middleware) => {
  return (req, res, next) => {
    res.setHeader("Cross-Origin-Embedder-Policy", "credentialless");
    res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
    middleware(req, res, next);
  };
};

module.exports = config;
