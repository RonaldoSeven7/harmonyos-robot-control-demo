var leju_variable_A;


import { Logger } from '../utils/Logger'
import {
    bodySensePostback,
    closeLED,
    faceDetect,
    genderDetect,
    getKey,
    heartBloodPostback,
    InfraredTempePostback,
    NFCPostback,
    openLED,
    picturePostBack,
    QRCodeDetect,
    robotAction,
    robotStopVoice,
    robotVoice,
    sceneStop,
    setKey,
    setLCD,
    TempeHumiPostback,
    magneticFieldPostback,
    colorCenter,
    COLOR_TYPE,
    getColorArea,
    getAreaPercent,
    getImgPara,
    detectColor
} from '../api/robotAPI'
import { RobotMsgType } from '../bean/RobotMsgType'
import { sleep } from '../ext/Extensions'

const TAG = 'pages/Index'

@Entry
@Component
struct Index {


    /*
     * @params: endAction: string 最后一次指令
     * */
    async run() {
        try {
            while (0 == 0) {
              leju_variable_A = await getKey()
              if (leju_variable_A == setKey('Compatible', '1')) {
                await robotAction('右下铲')
                await robotAction('右侧击')
                await robotAction('右前击')
                await robotAction('右后击')
                await robotAction('右踢')
                await robotAction('后仰右前踢')
                await robotAction('左下铲')
                await robotAction('左侧击')
                await robotAction('左前击')
                await robotAction('左后击')
                await robotAction('左踢')
                await robotAction('连续出拳')
                await robotAction('劈叉守门')
                await robotAction('右侧踢')
                await robotAction('右脚射门')
                await robotAction('左侧踢')
                await robotAction('左脚射门')
                await robotAction('拨球')
                await robotAction('举右手')
                await robotAction('举左手')
                await robotAction('伸展手臂')
                await robotAction('双手上举')
                await robotAction('前伸双手')
                await robotAction('双臂前伸弯腰')
                await robotAction('双手机械运动')
                await robotAction('双手前伸迈右脚')
                await robotAction('双手前伸迈左脚')
                await robotAction('前拥抱')
                await robotAction('摇手臂')
                await robotAction('欢呼')
                await robotAction('瞭望')
                await robotAction('背手鞠躬')
                await robotAction('蹲坐敲木鱼')
                await robotAction('金鸡独立')
                await robotAction('蹲起摆手')
                await robotAction('大鹏展翅')
                await robotAction('庆祝')
                await robotAction('后仰欢呼')
                await robotAction('右体侧运动')
                await robotAction('左体侧运动')
                await robotAction('压左腿')
                await robotAction('压右腿')
                await robotAction('劈跨伸腿')
                await robotAction('左右摇摆转手')
                await robotAction('慢摇手臂')
                await robotAction('稍息立正')
                await robotAction('站立')
                await robotAction('敬军礼')
                await robotAction('鞠躬')
                await robotAction('献花')
                await robotAction('背手鞠躬')
              }
            }

        } catch (err) {
            Logger.e(TAG, `run catch err: ${JSON.stringify(err)}`)
        } finally {
            await sceneStop()
        }

    }

    aboutToAppear() {
        Logger.i(TAG, `aboutToAppear start`)
        this.run()
    }

    aboutToDisappear() {
        Logger.i(TAG, `aboutToDisappear start`)
    }

    build() {
        Row({ space: 20 }) {
        }
        .alignItems(VerticalAlign.Top)
        .width('100%')
        .height('100%')
        .padding(24)
    }
}
