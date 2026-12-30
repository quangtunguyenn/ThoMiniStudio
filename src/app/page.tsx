import { Hero } from '@/components/home/Hero';
import { Welcome } from '@/components/home/Welcome';
import { Wheel } from '@/components/home/Wheel';
import { Services } from '@/components/home/Services';
import { TetGate } from '@/components/home/TetGate';
import { Process } from '@/components/home/Process';
import { Family } from '@/components/home/Family';
import { Pricing } from '@/components/home/Pricing';
import { Reviews } from '@/components/home/Reviews';
import { Faq } from '@/components/home/Faq';
import { Booking } from '@/components/home/Booking';

export default function Home() {
  return (
    <>
      <Hero />
      <Welcome />
      <Wheel />
      <Services />
      <TetGate />
      <Process />
      <Family />
      <Pricing />
      <Reviews />
      <Faq />
      <Booking />
    </>
  );
}
