//import Lottie animations
import Lottie from "lottie-react";
import Isometric from "../../../../public/animations/Isometric animation for UIUX design landing page..json";

const AppImage = () => {
  //Start Styling AppDownloadSection
  const AppDownloadSection_Styling1 = "flex justify-center";

  return (
    <div className={AppDownloadSection_Styling1}>
      <Lottie animationData={Isometric} />
    </div>
  );
};

export default AppImage;
