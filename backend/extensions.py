from flask_sqlalchemy import SQLAlchemy

# Created here, initialized in app.py via db.init_app(app)
# This pattern avoids circular imports between app.py and models.py
db = SQLAlchemy()
