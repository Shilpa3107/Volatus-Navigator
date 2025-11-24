import { notFound } from 'next/navigation';
import { DIVISIONS } from '@/lib/constants';

export function generateStaticParams() {
  return DIVISIONS.map((division) => ({
    slug: division.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const division = DIVISIONS.find((d) => d.slug === params.slug);

  if (!division) {
    return {
      title: 'Division Not Found'
    }
  }

  return {
    title: `${division.title} | Volatus Navigator`,
    description: division.description,
  }
}

export default function DivisionPage({ params }: { params: { slug: string } }) {
  const division = DIVISIONS.find((d) => d.slug === params.slug);

  if (!division) {
    notFound();
  }

  const { icon: Icon } = division;

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4">
          <Icon className="h-12 w-12 text-primary" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold">
            {division.title}
          </h1>
        </div>
        <p className="mt-4 text-xl text-muted-foreground">
          {division.description}
        </p>

        <div className="mt-12 prose lg:prose-lg">
          <p>
            Welcome to the {division.title} page. This section provides detailed information about our services and expertise in this area. We are committed to delivering exceptional results and innovative solutions tailored to your needs.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla.
          </p>
          <p>
            Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor. Maecenas mattis. Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor. Morbi lectus risus, iaculis vel, suscipit quis, luctus non, massa.
          </p>
        </div>
      </div>
    </div>
  );
}
