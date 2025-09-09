import Hero from '../src/components/Hero';
import HomeCards from '../src/components/Homecards';
import JobsListing from '../src/components/JobsListing';
import ViewAllJobs from '../src/components/ViewAllJobs';

const HomePage = () => {
  return (
    <>
      <Hero />
      <HomeCards />
      <JobsListing isHome={true} />
      <ViewAllJobs />
    </>
  );
};

export default HomePage;
