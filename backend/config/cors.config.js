export default function corsOption(clientURL) {
  return {
    origin: clientURL,
    credentials: true,
    optionsSuccessStatus: 200
  }
}