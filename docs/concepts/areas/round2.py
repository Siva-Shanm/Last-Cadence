"""Second round for the last station. usage: round2.py OUTDIR [clip]"""
import show,sys
show.SC={'station':[('hound','hare:216:180,hound:314:190','Medium, option 1: the hound','Still waits for somebody, and brought a light'),('parasol','hare:216:180,parasol:314:190','Medium, option 2: the umbrella fencer','A traveller who missed the train. The umbrella is the sheath'),('rhino','hare:210:180,rhino:320:194','Heavy, option 1: the iron rhino','Armoured like the front of an engine, fire in the seams'),('warden','hare:216:180,warden:312:194','Heavy, option 2: the barrier guard','The shield is a carriage door, and someone is still inside')],
 'bosses':[('train','train2:291:194','The last train','Claws, a real jaw, a burning mane'),('train-rage','train2:291:194:rage','The last train, second half','Every window on fire'),('weaver','weaver2:290:190','The weaver','What she weaves rises off the floor and becomes the sky'),('weaver-rage','weaver2:290:190:rage','The weaver, second half','Her eyes open and the night is finished')]}
show.TITLE={'station':'The last station: pick one medium and one heavy','bosses':'Both bosses, reworked'}
if __name__=='__main__': show.main()
