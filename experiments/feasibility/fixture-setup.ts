import { builds, createNotesServer, host } from './server.cjs';

export default async function startFixture() {
  const build = process.env.FP_BUILD ?? 'build-B';
  const server = createNotesServer(build);
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(builds[build], host, resolve);
  });

  return () => new Promise<void>((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
    server.closeAllConnections();
  });
}
