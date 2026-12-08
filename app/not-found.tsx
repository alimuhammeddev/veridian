import Image from "next/image";
import Link from "next/link";
import { ButtonArrow, buttonClasses } from "@/components/ui/Button";
import { photos } from "@/lib/images";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-svh items-center overflow-hidden bg-evergreen text-ivory">
      <Image src={photos.forestBridge} alt="" fill sizes="100vw" className="object-cover opacity-35" />
      <div className="absolute inset-0 bg-linear-to-t from-evergreen via-evergreen/60 to-evergreen/40" aria-hidden="true" />
      <div className="container-x relative z-10 py-40">
        <p className="eyebrow text-sage">Error 404</p>
        <h1 className="mt-6 max-w-3xl font-serif text-display text-balance">
          This path leads <em className="text-sage">off the map.</em>
        </h1>
        <p className="mt-8 max-w-md text-lg text-ivory/75">
          The page you’re looking for may have moved or no longer exists. Let’s get you back on the trail.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className={buttonClasses("solid-light")}>
            Return home <ButtonArrow />
          </Link>
          <Link href="/insights" className={buttonClasses("outline-light")}>
            Read our insights <ButtonArrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
