        document.addEventListener('DOMContentLoaded', function() {
            const emoji1Input = document.getElementById('emoji1');
            const emoji2Input = document.getElementById('emoji2');
            const previewEmoji1 = document.getElementById('previewEmoji1');
            const previewEmoji2 = document.getElementById('previewEmoji2');
            const resultBox = document.getElementById('resultBox');
            const resultImage = document.getElementById('resultImage');
            const resultText = document.getElementById('resultText');
            const mixBtn = document.getElementById('mixBtn');
            const randomBtn = document.getElementById('randomBtn');
            const exampleBoxes = document.querySelectorAll('.example-box');
            
            const popularEmojis = ['😒', '🥶', '🗿', '👑', '🤡', '🥵', '🫢', '😡', '🤯', '🙂‍↔️', '🥺', '😂', '😍', '🤣', '😊', '🙏', '💕', '😎', '🐶', '🐱', '🦊', '🐼', '🔥', '❤️', '🌟', '🚀', '🍕', '🍔', '🎮', '🏆', '😁', '😠', '🫥', '😈', '💀', '👻', '👽', '🤢'];
            
            function updatePreview() {
                previewEmoji1.textContent = emoji1Input.value || '😊';
                previewEmoji2.textContent = emoji2Input.value || '🐱';
            }
            
            async function mixEmojis() {
                const emoji1 = emoji1Input.value.trim();
                const emoji2 = emoji2Input.value.trim();
                
                if (!emoji1 || !emoji2) {
                    showError('Masukkan kedua emoji!');
                    return;
                }
                
                resultBox.className = 'result-box default';
                resultImage.style.display = 'none';
                resultBox.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
                resultText.textContent = 'Mencampur emoji...';
                resultText.style.color = '#a0d2ff';
                mixBtn.disabled = true;
                
                try {
                    const encodedEmoji1 = encodeURIComponent(emoji1);
                    const encodedEmoji2 = encodeURIComponent(emoji2);
                    
                    const apiUrl = `https://api.jerexd666.wongireng.my.id/tools/emojimix?emoji1=${encodedEmoji1}&emoji2=${encodedEmoji2}`;
                    
                    const response = await fetch(apiUrl);
                    
                    if (!response.ok) {
                        throw new Error(`Error: ${response.status}`);
                    }
                    
                    const imageBlob = await response.blob();
                    const imageUrl = URL.createObjectURL(imageBlob);
                    
                    resultImage.src = imageUrl;
                    resultImage.style.display = 'block';
                    resultBox.className = 'result-box';
                    resultBox.innerHTML = '';
                    resultBox.appendChild(resultImage);
                    resultText.textContent = `Berhasil! ${emoji1} + ${emoji2} = Gabungan Unik`;
                    resultText.style.color = '#4cd964';
                    
                } catch (error) {
                    console.error('Error:', error);
                    showError(`Kombinasi ${emoji1} dan ${emoji2} tidak didukung`);
                } finally {
                    mixBtn.disabled = false;
                }
            }
            
            function showError(message) {
                resultBox.className = 'result-box default';
                resultImage.style.display = 'none';
                resultBox.innerHTML = '<i class="fas fa-exclamation-triangle"></i>';
                resultText.textContent = message;
                resultText.style.color = '#ff3b30';
            }
            
            function generateRandomEmojis() {
                const randomIndex1 = Math.floor(Math.random() * popularEmojis.length);
                let randomIndex2 = Math.floor(Math.random() * popularEmojis.length);
                
                while (randomIndex2 === randomIndex1) {
                    randomIndex2 = Math.floor(Math.random() * popularEmojis.length);
                }
                
                emoji1Input.value = popularEmojis[randomIndex1];
                emoji2Input.value = popularEmojis[randomIndex2];
                updatePreview();
                
                setTimeout(mixEmojis, 300);
            }
            
            function setExampleEmojis(emoji1, emoji2) {
                emoji1Input.value = emoji1;
                emoji2Input.value = emoji2;
                updatePreview();
                
                setTimeout(mixEmojis, 300);
            }
            
            emoji1Input.addEventListener('input', updatePreview);
            emoji2Input.addEventListener('input', updatePreview);
            mixBtn.addEventListener('click', mixEmojis);
            randomBtn.addEventListener('click', generateRandomEmojis);
            
            exampleBoxes.forEach(box => {
                box.addEventListener('click', function() {
                    const emoji1 = this.getAttribute('data-emoji1');
                    const emoji2 = this.getAttribute('data-emoji2');
                    setExampleEmojis(emoji1, emoji2);
                });
            });
            
            updatePreview();
            setTimeout(mixEmojis, 800);
            
            const emojiBoxes = document.querySelectorAll('.emoji-box');
            emojiBoxes.forEach(box => {
                box.addEventListener('mouseenter', function() {
                    this.style.transform = 'scale(1.1)';
                    this.style.boxShadow = '0 0 20px rgba(0, 180, 219, 0.6)';
                });
                
                box.addEventListener('mouseleave', function() {
                    this.style.transform = 'scale(1)';
                    this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)';
                });
            });
            
            const exampleItems = document.querySelectorAll('.example-box');
            exampleItems.forEach(item => {
                item.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-5px)';
                });
                
                item.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
        });