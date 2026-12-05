// Sons dos passos do jogador
var ground : AudioClip[];                // lista com os sons de passo
var audioStepLengthWalk : float = 0.45;  // tempo entre um passo e outro, em segundos

private var step : boolean = true;       // indica se ja pode tocar o proximo passo

function OnControllerColliderHit (hit : ControllerColliderHit) {
	var controller : CharacterController = GetComponent(CharacterController);
	var velocidade : float = controller.velocity.magnitude;
	var chao : boolean = hit.gameObject.tag == "Ground" || hit.gameObject.tag == "Untagged";

	// so toca se estiver no chao, andando na velocidade normal
	if (controller.isGrounded && chao && velocidade > 5 && velocidade < 7 && step) {
		WalkOnGround();
	}
}

function WalkOnGround () {
	step = false;
	GetComponent.<AudioSource>().clip = ground[Random.Range(0, ground.length)];  // sorteia um som
	GetComponent.<AudioSource>().volume = 0.1;
	GetComponent.<AudioSource>().Play();
	yield WaitForSeconds(audioStepLengthWalk);  // espera antes do proximo passo
	step = true;
}

@script RequireComponent(AudioSource)