import React from 'react';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24 max-w-4xl">
      <div className="space-y-16">
        <section className="text-center space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold">Our Story</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            We believe that investing in yourself is the most beautiful thing you can do.
          </p>
        </section>

        <section className="aspect-video w-full rounded-2xl overflow-hidden bg-muted">
          <img 
            src="/images/hero.png" 
            alt="GlowUp Lifestyle" 
            className="w-full h-full object-cover"
          />
        </section>

        <section className="prose prose-lg md:prose-xl mx-auto text-foreground prose-p:text-muted-foreground prose-headings:font-serif">
          <h2>The Journey Starts Here</h2>
          <p>
            GlowUp Kit Store started in a small college dorm room with a simple idea: what if the tools we use to improve ourselves were as beautiful as the journey itself?
          </p>
          <p>
            We noticed that building healthy habits often feels clinical or overwhelming. Planners were boring, fitness gear was uninspiring, and self-care felt like an afterthought. We wanted to change that.
          </p>
          
          <h2>Curated with Intention</h2>
          <p>
            Every item in our store is carefully selected to spark joy and encourage consistency. From the soft pastel hues of our notebooks to the calming scents of our candles, every detail is designed to make your daily routines feel like a treat rather than a task.
          </p>
          <p>
            Whether you are focusing on your studies, building confidence, or establishing a fitness routine, we have a curated kit to support your unique goals.
          </p>

          <blockquote className="border-l-4 border-primary pl-6 my-10 italic font-serif text-2xl text-foreground">
            "Your environment dictates your energy. Surround yourself with things that inspire you to grow."
          </blockquote>
        </section>
      </div>
    </div>
  );
}
