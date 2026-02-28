from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager, jwt_required, create_access_token
from models import db, Task
import os

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///taskmaster.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = 'your-secret-key'  # Change in prod
db.init_app(app)
CORS(app)
jwt = JWTManager(app)

with app.app_context():
    db.create_all()

@app.route('/login', methods=['POST'])
def login():
    data = request.json
    if data.get('username') == 'admin' and data.get('password') == 'password':  # Demo auth
        token = create_access_token(identity=data['username'])
        return jsonify({'token': token})
    return jsonify({'msg': 'Bad credentials'}), 401

@app.route('/tasks', methods=['GET', 'POST'])
@jwt_required()
def handle_tasks():
    if request.method == 'POST':
        task = Task(title=request.json['title'], description=request.json.get('description', ''))
        db.session.add(task)
        db.session.commit()
        return jsonify(task.to_dict()), 201
    
    tasks = Task.query.all()
    return jsonify([t.to_dict() for t in tasks])

@app.route('/tasks/<int:id>', methods=['PUT', 'DELETE'])
@jwt_required()
def handle_task(id):
    task = Task.query.get_or_404(id)
    if request.method == 'DELETE':
        db.session.delete(task)
        db.session.commit()
        return '', 204
    
    task.title = request.json.get('title', task.title)
    task.description = request.json.get('description', task.description)
    task.completed = request.json.get('completed', task.completed)
    db.session.commit()
    return jsonify(task.to_dict())

if __name__ == '__main__':
    os.makedirs('instance', exist_ok=True)
    app.run(debug=True)
