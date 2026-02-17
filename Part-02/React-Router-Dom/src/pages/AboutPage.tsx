import { useParams } from "react-router-dom";

const AboutPage = () => {
  const { id } = useParams();

  return (
    <div>
      Welcome to About Page 👋
      <div className="">User Id :{id}</div>
    </div>
  );
};

export default AboutPage;
