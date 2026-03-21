<script lang="ts">
 import { goto } from '$app/navigation';

  function navigate() {
    goto('/about');
  }

    function navigatePresentation() {
    goto('/presentation');
  }
//   export let label: string; old syntax
// new syntax
 const { label = "Click Me" } = $props<{
  label?: string;
}>();

  function handleClick() {
    alert("Button clicked!");
  }
</script>

<button onclick={handleClick}>
  {label}
</button>

<button onclick={navigate}>
  Go to About
</button>

<button onclick={navigatePresentation}>
  Go to presentation
</button>

<style>
button {
  padding: 10px 16px;
  background: #ff3e00;
  border: none;
  color: white;
  border-radius: 6px;
}
</style>




