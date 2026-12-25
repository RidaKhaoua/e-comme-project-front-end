import { MoveRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'


interface ICategoryCardProps {
    name:string;
    imageUrl:string;
}

function CategoryCard({name, imageUrl}:ICategoryCardProps) {
  return (
    <Link  href={name.toLowerCase()}>
            <div className=" space-y-1">
              <Image
                width={200}
                height={200}
                loading="lazy"
                className="object-contain rounded-m w-full mb-2"
                alt={name}
                src={imageUrl}
              />
              <div className="flex items-center justify-between">
                <p className="text-sm text-primary font-semibold">{name}</p>
                <MoveRight className="size-4 text-primary" />
              </div>
            </div>
          </Link>
  )
}

export default CategoryCard