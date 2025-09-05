import { getDate } from "bangla-calendar";
import SocialMedia from "./SocialMedia";
export default function Header() {
  const today = new Date();

  // bangla Calender date
  const banglaDate = getDate(today, {
    format: "D MMMM, YYYYb",
    calculationMethod: "BD",
  });

  // Banglish Date
  const banglishDate = today.toLocaleDateString("bn-BD", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="max-w-7xl mx-auto">
      {/* Top navbar */}
      <section>
        <div className="flex flex-row justify-between items-center py-6">
          <div>
            {banglishDate} | {banglaDate}
          </div>
          <div> This is top nav</div>
          <div>
            <SocialMedia />
          </div>
        </div>

        <div className="flex flex-row justify-between pt-8 pb-4">
          <div className="flex gap-4">
            <a href="#">
              <img
                className="w-[150px]"
                src="/image/app-store-apple.png"
                alt="app-store-apple"
              />
            </a>
            <a href="#">
              <img
                className="w-[150px]"
                src="/image/icons-google-play.png"
                alt="icons-google-play"
              />
            </a>
          </div>
          <div>
            <a href="#">
              <img className="w-[150px] h-[150px]" src="/image/logo-3.png" alt="Logo" />
            </a>
          </div>
          <div>
            <button className="px-8 py-3 border rounded-lg">English</button>
          </div>
        </div>
      </section>
    </div>
  );
}
