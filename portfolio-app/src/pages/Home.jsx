import HeroSection from '../components/HeroSection';
import { profile } from '../data/profile';

const Home = () => (
  <>
    <title>{`${profile.name} · ${profile.title}`}</title>
    <HeroSection />
  </>
);

export default Home;
