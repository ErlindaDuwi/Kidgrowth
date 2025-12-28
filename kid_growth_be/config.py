import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "secret")
    SQLALCHEMY_DATABASE_URI = "mysql+pymysql://root:@127.0.0.1/kidgrowth"
    SQLALCHEMY_TRACK_MODIFICATIONS = False