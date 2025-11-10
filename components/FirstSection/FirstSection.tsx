import DecorativeText from "../DecorativeText/DecorativeText";
import styles from "./FirstSection.module.css";
import YumButton from "../YumButton/YumButton";
import RecipeSwiper from "../RecipesSwiper/RecipeSwiper";

export interface Recipe {
  id: number;
  name: string;
  image: string;
  cuisine: string;
  difficulty: string;
  prepTimeMinutes: number;
  rating: number;
  ingredients: string[];
  instructions: string;
}
const FirstSection = () => {
  return (
    <div className={styles.firstSection}>
      <div className={styles.container}>
        <div className={styles.leftSection}>
          <DecorativeText text="Delicious" rotate={-30} />
          <h1>Recipes for Every Occasion Here in Yummy Hub</h1>
          <p>
            Discover a wide range of recipes, from quick and easy meals to
            gourmet dishes, and find the perfect recipe for your next meal or
            special occasion with Yummy Hub recipes.
          </p>
          <YumButton title="Discover Recipes" />
          <p className={styles.trendingText}>Trending Recipe ➔ </p>
        </div>
        <div className={styles.rightSection}>
          <RecipeSwiper />
        </div>
      </div>
    </div>
  );
};

export default FirstSection;
