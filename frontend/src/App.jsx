import {useState} from "react";
import axios from "axios";
import QRCode from "react-qr-code";
import QRCodeGenerator from "qrcode";

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

function App() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const[qrImage, setQrImage] = useState("");

  const handleShorten = async (e) => {
    if (!url) return;
     try {
     const res= await axios.post(`${API_BASE_URL}/shorten`,{
      originalUrl: url
     });

     const newShortUrl = res.data.shortUrl;
     setShortUrl(newShortUrl);
     setCopied(false);
     
    const qr = await QRCodeGenerator.toDataURL(newShortUrl);
    setQrImage(qr);

     }catch (error) {
        console.error( error);
        alert("Error shortening URL");
     }
    }

    const handleCopy = () => {
      navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } 

  return (
    <div className ="min-h-screen flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl text-center font-bold mb-4">URL Shortener</h1>
      <div className="flex flex-col gap-3 w-full max-w-3xl items-center">
        <input
          type="text" className= "input input-success w-full"
          placeholder="Enter URL to shorten"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        
        />
        <button 
          onClick={handleShorten}
          className=" btn btn-primary items-center max-w-3xl w-full sm:auto hover:bg-blue-700 "
        >
          Shorten URL
        </button>
        {shortUrl && (
          <div className="mt-4 items-center flex flex-col max-w-3xl w-full sm:auto gap-3.5">
            <p className="text-lg text-center  font-semibold items-center">Shortened URL:</p>
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link  link-primary break-all"
            >
              {shortUrl}
            </a>
            <button
              onClick={handleCopy}
              className={`btn mt-2 w-full ${copied ? "btn-success" : "btn-secondary"}`}
            >
              {copied ? "Copied!" : "Copy"}
            </button>

             <div className="mt-4 shadow-mt-6 rounded text-center flex flex-col items-center">
            <p className="mb-2 text-center text-gray-800 font-semibold">Scan QR Code:</p>
            <QRCode value={shortUrl} size={180} />
          </div>

          {qrImage && (
         <a href={qrImage} download="qr-code.png" className="btn btn-accent w-full mt-2">
           Download QR Code
         </a>
        )}
      

          </div>
        )}
      </div>
    </div>
  );
}

export default App;
