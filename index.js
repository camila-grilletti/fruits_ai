import { Client } from "https://esm.sh/@gradio/client";

document.getElementById("fileName").addEventListener("change", async () => {
    const file = document.getElementById("fileName").files[0];
    if (!file) return;

    const client = await Client.connect("camigrilletti/fruits");

    const result = await client.predict("/classify_image", {
        img: file
    });
    
    document.getElementById("fruitType").textContent = result.data[0]?.label;
})

const input = document.getElementById('fileName');
const preview = document.getElementById('preview');
const previewImg = document.getElementById('previewImg');
const uploadLabel = document.getElementById('uploadLabel');

input.addEventListener('change', () => {
    const file = input.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    previewImg.src = url;
    preview.classList.add('preview--visible');
    uploadLabel.classList.add('upload--compact');
});