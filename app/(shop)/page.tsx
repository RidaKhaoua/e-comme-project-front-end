import Container from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { Check, Mail, MoveRight, RotateCcw, Truck } from "lucide-react";
import Link from "next/link";
import IMAGE1 from "../../assets/images/The Everyday Edit living room.svg";
import IMAGE2 from "../../assets/images/Quiet_dining_room.svg";

import Image from "next/image";
import HeadingSection from "@/components/shared/HeadingSection";
import {
  BESTSELLERS,
  CATEGORIES,
  NEW_ARRIVALS,
  TESTIMONIAL,
} from "@/constants";
import ProductCard from "@/components/shared/ProductCard";
import Testimonial from "@/components/shared/Testimonial";
import { Input } from "@/components/ui/input";
export const instant = false

export default function Home() {
  return (
    <main>
      <section className="py-6">
        <Container>
          <div className="md:flex md:items-stretch md:min-h-150 rounded-md overflow-hidden bg-surface-editorial">
            {/* Left */}
            <div className="flex-1/2 h-auto px-7 p-22 bg-surface-editorial space-y-8">
              <p className="text-action-primary font-extrabold text-xs tracking-[0.40em] ">
                THE EVERYDAY EDIT / 01
              </p>
              <p className="text-6xl text-primary font-display">
                Make room for better living.
              </p>
              <p className="text-secondary text-xl font-light">
                Thoughtfully designed furniture, lighting, and objects for the
                way you live.
              </p>
              <Button variant={"default"}>
                <Link href={"#"}>Explore the collection</Link>
                <MoveRight className="size-4" />
              </Button>
            </div>
            {/* Right */}
            <div className="flex-1/2 h-auto">
              <Image
                alt=""
                loading="eager"
                className="w-full h-full object-cover"
                src={IMAGE1}
              />
            </div>
          </div>
          <div className="mt-6 space-y-4 md:space-y-0 md:flex md:items-center px-6 py-3 rounded-md bg-surface-subtle text-sm text-secondary">
            <div className="flex items-center gap-1 md:flex-1/2">
              <Truck className="size-4" />
              <p>Free shipping over $150</p>
            </div>
            <div className="flex items-center gap-1 md:flex-1/2">
              <RotateCcw className="size-4" />
              <p>30-day easy returns</p>
            </div>
            <div className="flex items-center gap-1 md:flex-1/2">
              <Check className="size-4" />
              <p>Consiered materials</p>
            </div>
          </div>
        </Container>
      </section>
      <section id="featured_categories py-6">
        <Container>
          <HeadingSection
            title="THE COLLECTION"
            subTitle="Shop by category"
            link="/categories"
            linkName="View all"
          />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6 space-y-2 xl:space-y-0">
            {CATEGORIES.map((cat, index) => (
              <Link key={index} href={cat.href}>
                <div className=" space-y-1">
                  <Image
                    className="object-contain rounded-m w-full"
                    alt={cat.name}
                    src={cat.imgUrl}
                  />
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-primary font-semibold">
                      {cat.name}
                    </p>
                    <MoveRight className="size-4 text-primary" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <section id="best_seller " className="py-6">
        <Container>
          <HeadingSection
            title="THE FAVORITES"
            subTitle="Bestsellers"
            link="/bestsellers"
            linkName="view all"
          />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6 space-y-2 xl:space-y-0">
            {BESTSELLERS.map((item) => (
              <ProductCard key={item.id} data={item} isFav={true} />
            ))}
          </div>
        </Container>
      </section>
      <section id="studio_promotion" className="py-6">
        <Container>
          <div className="border border-border-subtle rounded-md md:flex md:items-stretch overflow-hidden">
            {/* Left */}
            <div className="w-3/4 p-5">
              <HeadingSection
                title="THE STILLMARK JOURNAL"
                subTitle="The art of slowing down"
              />
              <div className="space-y-3">
                <p className="text-secondary text-sm">
                  Simple rituals, warm textures, and pieces that make a space
                  your own
                </p>
                <Button variant={"outline"} className="flex items-center gap-2">
                  <span>Read the story</span>
                  <MoveRight className="size-4" />
                </Button>
              </div>
            </div>
            {/* Right */}
            <div className=" w-full md:w-1/2 bg-red-300">
              <Image
                className=" w-full object-cover  h-80 md:h-full"
                alt="Quiet_dining_room.svg"
                src={IMAGE2}
              />
            </div>
          </div>
        </Container>
      </section>
      <section id="new_arrivals " className="py-6">
        <Container>
          <HeadingSection
            title="THE FAVORITES"
            subTitle="Bestsellers"
            link="/bestsellers"
            linkName="view all"
          />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6 space-y-2 xl:space-y-0">
            {NEW_ARRIVALS.map((item) => (
              <ProductCard key={item.id} data={item} isFav={true} />
            ))}
          </div>
        </Container>
      </section>
      <section id="testimonial" className="py-6">
        <Container>
          <HeadingSection
            title="IN GOOD COMPANY"
            subTitle="At home with Stillmark"
          />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(330px,1fr))] gap-4 space-y-2 md:space-y-0">
            {TESTIMONIAL.map((item) => (
              <Testimonial
                key={item.id}
                rating={item.rating}
                description={item.description}
                productName={item.productName}
                userName={item.userName}
              />
            ))}
          </div>
        </Container>
      </section>

      <section id="newsletter_subscription" className="py-6">
        <Container>
          <div className="bg-surface-accent-tint p-4 rounded-md md:flex md:items-center md:justify-between space-y-3 md:space-y-0">
            <div className="md:flex-1/2">
              <HeadingSection
                title="GOOD THINGS OCCASIONALLY"
                subTitle="The Stillmark Letter"
              />
              <p className="text-secondary font-normal text-sm">
                Fresh arrivals, thoughtful reads, and occasional offer.
              </p>
            </div>
            <form action="" className="md:flex-1/3 w-full">
              <div className="flex items-center gap-2 w-full">
              <div className="flex items-center w-full justify-between border border-border-subtle bg-surface-base rounded-md pr-2">
              <Input placeholder="Email adress" className="border-0 bg-transparent! outline-0! ring-0!"/>
              <Mail className="text-secondary size-4"/>
              </div>
              <div className="">
              <Button size={"lg"}>subscribe</Button>
              </div>
              </div>
            </form>
          </div>
        </Container>
      </section>
    </main>
  );
}
