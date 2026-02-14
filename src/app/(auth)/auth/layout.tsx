import Image from "next/image";
import AuthImageCarousel from "@/components/auth/AuthImageCarousel";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const mode = "multiple" as "multiple" | "multiple"; // change to "multiple" for Swiper carousel
  const image = "/auth/auth_2.png";
  const images = ["/auth/auth_0.png", "/auth/auth_2.png", "/auth/auth_3.png", "/auth/auth_4.png", "/auth/auth_5.png", "/auth/auth_6.png"];

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left side – cover image */}
      <aside className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center hover:scale-105 transition-all duration-300">
          {mode === "multiple" ? (
            <AuthImageCarousel images={images} className="h-full w-full" />
          ) : (
            <Image
              src={image}
              alt="Auth Image"
              width={500}
              height={500}
              className="object-cover"
              priority
            />
          )}
        </div>
      </aside>

      {/* Right side – auth forms (login, forgot-password, verify-email, reset-password) */}
      <main className="w-full lg:w-1/2 xl:w-[45%] flex flex-col items-center justify-center p-6 sm:p-8 md:p-12 overflow-auto">
        <div className="w-full max-w-md   hover:scale-105 transition-all duration-300">{children}</div>
      </main>
    </div>
  );
}
