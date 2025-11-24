import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { DIVISIONS } from '@/lib/constants';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');
  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative container mx-auto h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight">
            Pioneering the Future of Aerospace
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90">
            Volatus Navigator provides a unified gateway to our diverse range of
            aerospace solutions, from advanced drone technology to expert
            training.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/contact">Get In Touch</Link>
          </Button>
        </div>
      </section>

      <section id="divisions" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">
              Our Divisions
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
              Explore our specialized divisions, each a leader in its respective
              field of the aerospace industry.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {DIVISIONS.map((division) => {
              const divisionImage = PlaceHolderImages.find(
                (img) => img.id === division.slug
              );
              return (
                <Card
                  key={division.slug}
                  className="flex flex-col overflow-hidden transition-transform transform hover:-translate-y-2 hover:shadow-xl"
                >
                  {divisionImage && (
                    <div className="aspect-w-3 aspect-h-2">
                      <Image
                        src={divisionImage.imageUrl}
                        alt={divisionImage.description}
                        data-ai-hint={divisionImage.imageHint}
                        width={600}
                        height={400}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                      <division.icon className="h-6 w-6 text-primary" />
                      {division.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription>{division.description}</CardDescription>
                  </CardContent>
                  <CardFooter>
                    <Button asChild variant="link" className="p-0">
                      <Link href={`/divisions/${division.slug}`}>
                        Learn More <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
