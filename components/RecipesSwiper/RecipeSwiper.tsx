"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { recipesData } from "../../data/recipes";
import Image from "next/image";
import styles from "./RecipeSwiper.module.css";

export default function RecipeSwiper() {
  return (
    <div className={styles.wrapper}>
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={40}
        slidesPerView={1}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className={styles.swiper}
      >
        {recipesData.map((recipe) => (
          <SwiperSlide key={recipe.id} className={styles.slide}>
            <article className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image
                  src={recipe.image}
                  alt={recipe.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 520px"
                  className={styles.image}
                  priority={recipe.id === 1}
                />
              </div>
              <div className={styles.content}>
                <div className={styles.tags}>
                  {recipe.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <h3 className={styles.title}>{recipe.title}</h3>
                <p className={styles.description}>
                  <strong>Ingredients:</strong> {recipe.description}
                </p>
                <button
                  type="button"
                  aria-label={`View ${recipe.title}`}
                  className={styles.cta}
                >
                  <span className={styles.ctaArrow} />
                </button>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
