// pages/[kategoria]/[slug].js
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter'; // Do parsowania frontmatter
import { serialize } from 'next-mdx-remote/serialize'; // Do kompilacji MDX
import { MDXRemote } from 'next-mdx-remote'; // Do renderowania MDX po stronie klienta

// Importy MUI
import { Container, Typography, Paper } from '@mui/material';
import Head from 'next/head';

// Załóżmy, że komponent Quizu stworzysz w osobnym pliku
// import Quiz from '../../components/Quiz';

// Krok 4a: Definiowanie wszystkich możliwych ścieżek (URL)
export async function getStaticPaths() {
  const contentDir = path.join(process.cwd(), 'content');
  const kategorie = fs.readdirSync(contentDir); // Czyta foldery (np. ['gramatyka'])

  let paths = [];

  for (const kategoria of kategorie) {
    const kategoriaDir = path.join(contentDir, kategoria);
    const files = fs.readdirSync(kategoriaDir).filter(f => f.endsWith('.mdx'));

    for (const file of files) {
      paths.push({
        params: {
          kategoria: kategoria,
          slug: file.replace('.mdx', ''), // Usuwa rozszerzenie pliku, aby uzyskać slug
        },
      });
    }
  }

  // paths będzie wyglądać tak:
  // [ { params: { kategoria: 'gramatyka', slug: 'demo-present-simple' } } ]
console.log('--- 🕵️‍♂️ DEBUG: getStaticPaths ---');
  console.log('Aktualny katalog (process.cwd()):', process.cwd());
  console.log('Szukany folder z treścią (contentDir):', contentDir);
  console.log('Znalezione podfoldery (kategorie):', kategorie);
  console.log('Finalna lista wygenerowanych ścieżek (paths):');
  console.log(JSON.stringify(paths, null, 2));
  console.log('---------------------------------');
  return {
    paths,
    fallback: false, // Oznacza, że jeśli ścieżka nie istnieje, zwróci 404
  };
}

// Krok 4b: Pobieranie danych dla KONKRETNEJ strony
export async function getStaticProps({ params }) {
  const { kategoria, slug } = params;
  const filePath = path.join(process.cwd(), 'content', kategoria, `${slug}.mdx`);

  const fileContent = fs.readFileSync(filePath, 'utf-8');

  // Parsowanie pliku .mdx
  // `data` to obiekt z Twoim frontmatter
  // `content` to string z treścią MDX (poza frontmatter)
  const { data, content } = matter(fileContent);

  // Kompilacja MDX
  const mdxSource = await serialize(content);

  return {
    props: {
      frontmatter: data, // Przekazujemy frontmatter jako props
      mdxSource: mdxSource, // Przekazujemy skompilowany MDX
    },
  };
}

// Krok 5: Komponent strony (omówiony poniżej)
export default function PostPage({ frontmatter, mdxSource }) {
  const { title, description, quiz } = frontmatter;

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Head>
      <Container maxWidth="md" sx={{ my: 4 }}>
        <Paper sx={{ p: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom>
            {title}
          </Typography>
          
          {/* Renderowanie treści MDX (instrukcje, wstęp, etc.) */}
          <MDXRemote {...mdxSource} />

          {/* TODO: Komponent Quizu */}
          {/* <Quiz questions={quiz} /> */}
          
          {/* Do celów debugowania, aby zobaczyć, czy quiz się wczytał: */}
          <Typography variant="h4" sx={{ mt: 4 }}>
            Quiz (Dane JSON):
          </Typography>
          <pre style={{ background: '#f5f5f5', padding: '10px', overflowX: 'auto' }}>
            {JSON.stringify(quiz, null, 2)}
          </pre>

        </Paper>
      </Container>
    </>
  );
}