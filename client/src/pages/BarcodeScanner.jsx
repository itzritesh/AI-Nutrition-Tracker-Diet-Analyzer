import { useRef, useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";
import Layout from "../components/Layout";
import API from "../services/api";

function BarcodeScanner() {

  const videoRef = useRef(null);

  const [product, setProduct] = useState(null);

  const scanner = new BrowserMultiFormatReader();

  const startScanner = async () => {

    const devices = await BrowserMultiFormatReader.listVideoInputDevices();

    scanner.decodeFromVideoDevice(

      devices[0].deviceId,

      videoRef.current,

      async (result) => {

        if (result) {

          scanner.reset();

          const res = await API.post("/barcode", {

            barcode: result.getText()

          });

          setProduct(res.data.product);

        }

      }

    );

  };

  return (

    <Layout>

      <h1>Barcode Scanner</h1>

      <video
        ref={videoRef}
        width="400"
      />

      <br />

      <button onClick={startScanner}>
        Start Scanner
      </button>

      {

        product &&

        <div className="nutrition-result">

          <h2>{product.title}</h2>

          <img
            src={product.image}
            width="200"
            alt={product.title}
          />

          <p>

            Calories:

            {product.nutrition.nutrients[0]?.amount}

          </p>

        </div>

      }

    </Layout>

  );

}

export default BarcodeScanner;