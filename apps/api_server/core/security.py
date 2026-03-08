from cryptography.fernet import Fernet
import os
from apps.api_server.core.config import settings

# Not: Üretim ortamında bu anahtar .env dosyasından okunmalıdır.
# Eğer anahtar yoksa, konfigürasyondan veya ortam değişkenlerinden alınır.
ENCRYPTION_KEY = getattr(settings, "ENCRYPTION_KEY", Fernet.generate_key().decode())

cipher_suite = Fernet(ENCRYPTION_KEY.encode())

def encrypt_data(data: str) -> str:
    if not data:
        return data
    return cipher_suite.encrypt(data.encode()).decode()

def decrypt_data(encrypted_data: str) -> str:
    if not encrypted_data:
        return encrypted_data
    try:
        return cipher_suite.decrypt(encrypted_data.encode()).decode()
    except Exception:
        # Hata durumunda veya şifrelenmemiş veride (geçiş süreci için) orijinali dön
        return encrypted_data
