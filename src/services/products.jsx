import Papa from "papaparse";

const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQwBwQY92-pfcFgkfrBhpADelj0OBY3pNXtcFqTSX4DrGAc3l9UCO4Tvqvi2j9KVHwoWq3auvcdDQ_a/pub?gid=0&single=true&output=csv";

export async function getProducts() {
  const response = await fetch(SHEET_URL);
  const csvText = await response.text();

  const parsed = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  return parsed.data.map((product) => ({
    ...product,
    images: product.images
      ? product.images.split("|").map((img) => img.trim())
      : [],
  }));
}
