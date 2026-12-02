type User = { id: number; name: string };

type FetchState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "resolved"; data: User[] }
  | { status: "rejected"; error: string };

function render(state: FetchState) {
  const list = document.querySelector("#users");
  if (!list) return;

  switch (state.status) {
    case "idle":
      list.innerHTML = "";
      break;
    case "loading":
      list.innerHTML = "<p>Laddar...</p>";
      break;
    case "resolved":
      // TS vet här att state.data finns
      list.innerHTML = state.data.map(u => `<li>${u.name}</li>`).join("");
      break;
    case "rejected":
      // TS vet här att state.error finns
      list.innerHTML = `<p>Fel: ${state.error}</p>`;
      break;
     default:
        const _check: never = state;
  } 
}

const state: FetchState = {status: 'loading'}

render(state);
