type Recipes = {
  id: number,
  ingredients: string[],
  name: string,
  userId: number
};

type Chef = {
  id: number,
  firstName: string,
  birthDate: string
};


async function getChefBirthday(id: number): Promise<string> {
  try {
    const responseRecipes = await fetch(`https://dummyjson.com/recipes/${id}`);
    if (!responseRecipes.ok) {
      throw new Error(`Errore nella richiesta della ricetta: ${responseRecipes.statusText}`);
    }
    const data: Recipes = await responseRecipes.json();

    const responseChef = await fetch(`https://dummyjson.com/users/${data.userId}`);
    if (!responseChef.ok) {
      throw new Error(`Errore nella richiesta dell'utente: ${responseChef.statusText}`);
    }
    const responseJson: Chef = await responseChef.json()

    return responseJson.birthDate;

  } catch (error) {
    console.error(error);
    throw new Error('Impossibile ottenere la data di nascita dello chef.');
  }
};

(async () => {
  try {
    const chefBirth: string = await getChefBirthday(1);
    console.log(`Data di nascita dello chef: ${chefBirth}`);
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message);
    }
  }
  console.log('programma finito!');
})();