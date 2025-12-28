import pymysql

def get_db_connection():
    return pymysql.connect(
        host="localhost",
        user="root",
        password="",
        database="kidgrowth",
        cursorclass=pymysql.cursors.DictCursor
    )
