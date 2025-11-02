import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// Import local Swiper styles
import './css/Swiper.css';

// import required modules
import { EffectCards, Navigation } from 'swiper/modules';

import * as tf from '@tensorflow/tfjs';
import * as tmImage from '@teachablemachine/image';


export default function Cards() {
  const [model, setModel] = useState(null);
  const [webcam, setWebcam] = useState(null);
  const path= "./custom_model/";
  // let webcam;
  
  useEffect(() => {
    async function loadModel() {
      const modelPath = path + "model.json";
      const metadataPath = path + "metadata.json";

      const customModel = await tmImage.load(modelPath, metadataPath);
      setModel(customModel);
    }

    if(model === null) {
      loadModel();
    }
  }, [model]);

  // useEffect(() => {
  //   async function loadWebcam () {
  //     const webcam = new tmImage.Webcam(200, 200, true);
  //     setWebcam(webcam);
      
  //     await webcam.setup();
  //     await webcam.play();
  //     window.requestAnimationFrame(loop);
  //   }

  //   if(webcam === null) {
  //     loadWebcam();
  //     console.log(webcam);
  //   }
  // }, [webcam]);

  // async function loop() {
  //   webcam.update();
  //   await predict();
  //   window.requestAnimationFrame(loop);
  // }

  // async function predict() {
  //   const predictions = await model.predict(webcam.canvas);
  //   const topPrediction = Math.max(...predictions.map((p) => p.probability));
  //   const topPredictionIndex = predictions.findIndex(
  //     (p) => p.probability === topPrediction
  //   );
    
  //   console.log(predictions[topPredictionIndex].className);
  // }

  useEffect(() => {
    async function loadWebcam() {
      // load model
      const modelPath = path + "model.json";
      const metadataPath = path + "metadata.json";

      const customModel = await tmImage.load(modelPath, metadataPath);
      setModel(customModel);

      const webcamInstance = new tmImage.Webcam(200, 200, true);
      setWebcam(webcamInstance);
      
      await webcamInstance.setup();
      await webcamInstance.play();
      
      // loop function used by the webcam through requestAnimationFrame
      const loopFunction = async () => {
        webcamInstance.update();
        if (customModel && webcamInstance) {
          try {
            const predictions = await customModel.predict(webcamInstance.canvas);
            const topPrediction = Math.max(...predictions.map((p) => p.probability));
            const topPredictionIndex = predictions.findIndex(
              (p) => p.probability === topPrediction
            );
            console.log(predictions[topPredictionIndex].className);
          } catch (error) {
            console.error('Prediction error:', error);
          }
        }
        animationFrameId = window.requestAnimationFrame(loopFunction);
      };
      
      let animationFrameId = window.requestAnimationFrame(loopFunction);
      
      // Cleanup function
      return () => {
        if (animationFrameId) {
          window.cancelAnimationFrame(animationFrameId);
        }
        if (webcamInstance) {
          webcamInstance.stop();
        }
      };
    }
  
    if (webcam === null) {
      loadWebcam();
    }
  }, [webcam, model]);

  const storeResponse = (event) => {
    console.log(event.target.value);
  }

  return (
    <Swiper
      spaceBetween={50}
      modules={[Navigation]}
      navigation
      className="mySwiper"
    >
      <SwiperSlide>
        <form>
          <h2>Select one:</h2>
          <input 
            type="button" 
            name="sweet-salty" 
            value="sweet" 
            onClick={storeResponse}
          />
          <p>or</p>
          <input 
            type="button" 
            name="sweet-salty" 
            value="salty" 
            onClick={storeResponse}
          />
        </form>
      </SwiperSlide>
      <SwiperSlide>
        <form>
          <h2>Select one:</h2>
          <input
            type="button" 
            name="coffee-tea" 
            value="coffee" 
            onClick={storeResponse} 
          />
          <p>or</p>
          <input
            type="button" 
            name="coffee-tea" 
            value="tea" 
            onClick={storeResponse}
          />
        </form>
      </SwiperSlide>
      <SwiperSlide>
        <form action={storeResponse}>
          <h2>Select one:</h2>
          <input 
            type="button" 
            name="beach-mountains" 
            value="beach" 
            onClick={storeResponse}
          />
          <p>or</p>
          <input 
            type="button" 
            name="beach-mountains" 
            value="mountains" 
            onClick={storeResponse}
          />
        </form>
      </SwiperSlide>
      <SwiperSlide>
        <form action={storeResponse}>
          <h2>Select one:</h2>
          <input 
            type="button" 
            name="summer-winter" 
            value="summer" 
            onClick={storeResponse}
          />
          <p>or</p>
          <input 
            type="button" 
            name="summer-winter" 
            value="winter" 
            onClick={storeResponse}
          />
        </form>
      </SwiperSlide>
      <SwiperSlide>
        <form action={storeResponse}>
          <h2>Select one:</h2>
          <input 
            type="button" 
            name="cats-dogs" 
            value="cats" 
            onClick={storeResponse}
          />
          <p>or</p>
          <input
            type="button" 
            name="cats-dogs" 
            value="dogs" 
            onClick={storeResponse} 
          />
        </form>
      </SwiperSlide>
      <SwiperSlide>
        <form action={storeResponse}>
          <h2>Select one:</h2>
          <input 
            type="button" 
            name="pizza-pasta" 
            value="pizza" 
            onClick={storeResponse}
          />
          <p>or</p>
          <input 
            type="button" 
            name="pizza-pasta" 
            value="pasta" 
            onClick={storeResponse}
          />
        </form>
      </SwiperSlide>
      <SwiperSlide>
        <form action={storeResponse}>
          <h2>Select one:</h2>
          <input 
            type="button" 
            name="books-movies" 
            value="books" 
            onClick={storeResponse}
          />
          <p>or</p>
          <input 
            type="button" 
            name="books-movies" 
            value="movies" 
            onClick={storeResponse}
          />
        </form>
      </SwiperSlide>
      <SwiperSlide>
        <form action={storeResponse}>
          <h2>Select one:</h2>
          <input 
            type="button" 
            name="cake-pie" 
            value="cake" 
            onClick={storeResponse}
          />
          <p>or</p>
          <input 
            type="button" 
            name="cake-pie" 
            value="pie" 
            onClick={storeResponse}
          />
        </form>
      </SwiperSlide>
      <SwiperSlide>
        <form action={storeResponse}>
          <h2>Select one:</h2>
          <input 
            type="button" 
            name="sunrise-sunset" 
            value="sunrise" 
            onClick={storeResponse}
          />
          <p>or</p>
          <input 
            type="button" 
            name="sunrise-sunset" 
            value="sunset" 
            onClick={storeResponse}
          />
        </form>
      </SwiperSlide>
      <SwiperSlide>
        <form action={storeResponse}>
          <h2>Select one:</h2>
          <input 
            type="button" 
            name="city-countryside" 
            value="city" 
            onClick={storeResponse}
          />
          <p>or</p>
          <input 
            type="button" 
            name="city-countryside" 
            value="countryside" 
            onClick={storeResponse}
          />
        </form>
      </SwiperSlide>
    </Swiper>
  );
};