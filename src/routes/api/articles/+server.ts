import { fetchMarkdownPosts } from '#lib/utils/index.ts';

export const GET = async () => {
  const allPosts = await fetchMarkdownPosts();
  return Response.json(allPosts);
};
