import { _decorator, Component, Node ,Collider2D, Contact2DType,find, Script} from 'cc';
import { PlayerInfo } from './PlayerData';
import { GameRootSrcipt } from './GameRootSrcipt';
const { ccclass, property } = _decorator;

@ccclass('EnemySrcipt')
export class EnemySrcipt extends Component {

    hp: number= 200

    player: Node = null!

    start() {
        this.EnemyHit()

        this.player = find('Canvas/GameRoot/PlayerRoot')

    }

    update(deltaTime: number) {
        this.EnemyMoveEvent(deltaTime)
    }


    //受击逻辑事件
    EnemyHit(){
        const GameRootNode = find('Canvas/GameRoot')
        const GameRootst = GameRootNode.getComponent(GameRootSrcipt)
        
        const comp = this.node.getComponent(Collider2D)
        comp.on(Contact2DType.BEGIN_CONTACT, (self: Collider2D , other: Collider2D)=>{
        if(other.node.name === 'Bullet'){
            console.log('被子弹打到了')
            this.hp -= PlayerInfo.bulletAtk
            GameRootst.showOneAtkLabel(PlayerInfo.bulletAtk,this.node.position.x,this.node.position.y)
            other.node.destroy()
        } else if(other.node.name === 'Flywhee'){
            console.log('被飞轮打到了')
            this.hp -= PlayerInfo.rollAtk
            GameRootst.showOneAtkLabel(PlayerInfo.rollAtk,this.node.position.x,this.node.position.y)
        }
        
        if(this.hp <=0 ){
            this.node.destroy()
            GameRootst.playerAddExp(50)
        }

      },this)
    }
    

    //朝向玩家移动逻辑
    EnemyMoveEvent(deltaTime){
        if(!this.player){
            return
        }
        const speed = 50
        const aimPos = this.player.getPosition()
        const curPos = this.node.getPosition()
        const dir = aimPos.subtract(curPos).normalize()
        let x = this.node.position.x
        let y = this.node.position.y
        this.node.setPosition(x + dir.x * speed * deltaTime, y + dir.y * speed * deltaTime)
    }

    
}


