declare module "*.css";
declare module "*.json" {
  const value: Record<string, number>;
  export default value;
}
