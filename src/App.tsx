import AccordingList from "./components/AccordingList";
import MainHeading from "./components/MainHeading";
import SecuritySystemReview from "./components/SecuritySystemReview";

const App = () => {
  return (
    <main className="pt-[15px] md:pt-[30px] md:px-[130px] flex flex-col md:grid md:grid-cols-8 gap-5">
      <MainHeading />
      <AccordingList />
      <SecuritySystemReview />
    </main>
  );
};

export default App;
