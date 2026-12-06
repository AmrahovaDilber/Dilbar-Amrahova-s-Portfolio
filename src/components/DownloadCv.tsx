import { FiDownload } from "react-icons/fi";

export default function DownloadCv() {
  return (
    <a href="/DilberAmrahovaCV.pdf" download className="btn-ghost">
      <FiDownload size={16} />
      Download CV
    </a>
  );
}
